	//在最后添加一列按钮
	cols[cols.length] = {col:
		{header:'', width:50, xtype:'actioncolumn', menuDisabled:true, align:'center', items:[{
				icon: 'resources/images/icons/button/chkw.gif',
				tooltip: jx.exp.text12, //'查看审批进度'
				handler: function(grid, rowIndex, colIndex) {
					var rec = grid.getStore().getAt(rowIndex);
					var taskId = rec.get('wf_assign__task_id');
					var instanceId = rec.get('wf_assign__instance_id');
					var funId = rec.get('wf_assign__fun_id');
					var dataId = rec.get('wf_assign__data_id');
					
					var assignData = {taskId:taskId, instanceId:instanceId, funId:funId, dataId:dataId};
					JxUtil.showCheckWindow(assignData, 'check_work');
				}
			}]
		}
	};

	//把任务描述字段值改为超链接
	var renderTask = function(val, metaData, record) {
		var funId = record.get('wf_assign__fun_id');
		var dataId = record.get('wf_assign__data_id');
		var userId = record.get('wf_assign__assign_userid');
		
		var chgcolor = 'onmouseover="this.style.color=\'#FF4400\';" onmouseout="this.style.color=\'#0080FF\';"';
		var html = '<a style=\'color:#0080FF;\' '+ chgcolor +' onclick="JxUtil.showCheckData(\''+ funId +'\', \''+ dataId +'\', \''+ userId +'\');">'+ val +'</a>';
		return html;
	};
	
	//把第一列的值改为超链接
	//cols[0].col.renderer = renderTask;
	
	//不需要复选模式
	//config.param.selectModel = 'row';

	config.eventcfg = {
		
		//批量转派任务
		trantask: function(){
            var self = this;
            var records = self.grid.getSelectionModel().getSelections();
			if (!JxUtil.selected(records)) return;
            
           	//必须是同一个流程的同一个节点的任务才能统一转派
            var curnodeid = '', curproid = '';
            for (var i = 0; i < records.length; i++) {
                var cpid = records[i].get('wf_task__process_id');
                if (curproid.length == 0) {
                    curproid = cpid;
                } else {
                    if (curproid != cpid) {
                        JxHint.alert(jx.exp.text13);//'批量转派必须是同一流程的任务！'
                        return;
                    }
                }
                
                var cnid = records[i].get('wf_task__node_id');
                if (curnodeid.length == 0) {
                    curnodeid = cnid;
                } else {
                    if (curnodeid != cnid) {
                        JxHint.alert(jx.exp.text14);//'批量转派必须是同一流程同一审批节点的任务！'
                        return;
                    }
                }
            }
           
            var taskForm = new Ext.form.FormPanel({
                	id: 'sel_tran_task_form',
                    layout:'form',
               		hideLabels:true,
                	bodyStyle: 'padding: 10px 0 0 10px;',
                    items: [
                        {xtype:'textarea', name:'wf_task__check_desc', value:jx.exp.text15,//'由管理员统一转派审批任务'
                            anchor:'100%', height:80, maxLength:500},
                        {xtype:'hidden', name:'wf_task__next_userid'},
                        {xtype:'hidden', name:'wf_task__next_nodeid'},
                        {xtype:'trigger',
                             anchor:'60%',
                             name:'wf_task__next_user',
                             readOnly:false, triggerClass:'x-form-search-trigger',
                             maxLength:20, editable:false, 
                             onTriggerClick: function() {
                                 var selcfg = {pageType:'combogrid', nodeId:'sys_user', layoutPage:'/public/layout/layout_tree.js', sourceField:'sys_user.user_name;user_id', targetField:'wf_task.next_user;next_userid', whereSql:"sys_user.is_novalid = '0'", whereValue:'', whereType:'', isSame:'0', isShowData:'1', isMoreSelect:'0',isReadonly:'1'};

                                 JxSelect.createSelectWin(selcfg, this, 'sel_tran_task_form');
                             },
                             listeners:{render:function(f){f.el.dom.setAttribute('placeholder', jx.exp.text16)}}//'选择转派人'
                        },
                        {xtype:'trigger',
                             anchor:'60%',
                             name:'wf_task__next_node',
                             readOnly:false, triggerClass:'x-form-search-trigger',
                             maxLength:20, editable:false, 
                             onTriggerClick: function() {
                                 var selcfg = {pageType:'combogrid', nodeId:'wf_node', sourceField:'wf_node.node_title;node_id', targetField:'wf_task.next_node;next_nodeid', whereSql:"node_type = 'task' and process_id = ?", whereValue:curproid, whereType:'string', isSame:'0', isShowData:'1', isMoreSelect:'0',isReadonly:'1'};

                                 JxSelect.createSelectWin(selcfg, this, 'sel_tran_task_form');
                             },
                             listeners:{render:function(f){f.el.dom.setAttribute('placeholder', jx.exp.text17)}}//'选择转派下一个节点'
                        }
                    ]
                });

            //创建对话框
            var win = new Ext.Window({
                title:jx.exp.text18,//'批量转派任务'
                layout:'fit',
                width:500,
                height:265,
                resizable: false,
                modal: true,
                closeAction:'close',
                items:[taskForm],

                buttons: [{
                    text:jx.base.ok,	//确定
                    handler:function(){
                        var form = taskForm.getForm();
                        var checkDesc = form.findField('wf_task__check_desc').getValue();
                        //重新分配审批人
                        var nextUserId = form.findField('wf_task__next_userid').getValue();
                        var nextUserName = form.findField('wf_task__next_user').getValue();
                        var nextNodeId = form.findField('wf_task__next_nodeid').getValue();
                        if (nextUserId.length > 0 || nextNodeId.length > 0) {
                            if (nextUserId.length > 0 && nextNodeId.length > 0) {
                            	JxHint.alert(jx.exp.text19);//'同时选择转派人与转派节点时，将优先按照转派节点对应的分配人执行审批任务！'
                            }
                        } else {
                            JxHint.alert(jx.exp.text20);//'必须选择转派人与指定转派节点其中一项！'
                        	return;
                        }
                        
                        var curfunid = '';
                        var e = encodeURIComponent;
                        //执行后台请求；下面的参数一个不能少，不然会影响后台执行
                        var params = 'funid=wf_assign&pagetype=chkgrid&eventcode=execheck'+
                            '&check_type=Y&check_desc='+ e(checkDesc) +
                            '&next_userid='+ nextUserId +'&next_user='+ e(nextUserName) +
                            '&next_nodeid=' + nextNodeId +'&deal_desc=trantask&isforce=1';

                        for (var i = 0; i < records.length; i++) {
                            if (curfunid.length == 0) {
                                curfunid = records[i].get('wf_assign__fun_id');
                                params += '&check_funid=' + curfunid;
                            }
                            
                            var taskId = records[i].get('wf_assign__task_id');
                            var dataId = records[i].get('wf_assign__data_id');
                            params += '&taskid=' + taskId + '&keyid=' + dataId;
                        }

                        var endcall = function(data) {
                            //重新加载数据
                            self.grid.getStore().reload();
                            //关闭
                            win.close();
                        };

                        Request.postRequest(params, endcall);
                    }
                },{
                    text:jx.base.cancel,	//取消
                    handler:function(){win.close();}
                }]
            });
            win.show();
		}
        
    };