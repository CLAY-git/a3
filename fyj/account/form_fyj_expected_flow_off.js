Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};
	
	var Dataaudit = Jxstar.findComboData('audit');
	var items = [{
		border:false,
		layout:'form',
		autoHeight:true,
		cls:'x-form-main',
		items:[{
			anchor:'100%',
			border:false,
			layout:'column',
			autoHeight:true,
			items:[{
				border:false,
				columnWidth:0.33,
				layout:'form',
				items:[
					{xtype:'combo', fieldLabel:'状态', name:'fyj_expected_flow_off__fyj_auditing',
						anchor:'100%', readOnly:true, editable:false,
						store: new Ext.data.SimpleStore({
							fields:['value','text'],
							data: Dataaudit
						}),
						emptyText: jx.star.select,
						mode: 'local',
						triggerAction: 'all',
						valueField: 'value',
						displayField: 'text',
						value: Dataaudit[0][0]},
					{xtype:'trigger', fieldLabel:'客户名称', name:'fyj_expected_flow_off__fyj_customer_name',
						anchor:'100%', triggerClass:'x-form-search-trigger',
						maxLength:50, allowBlank:false, labelStyle:'color:#0077FF;', labelSeparator:'*', editable:false,
						onTriggerClick: function() {
							var selcfg = {"pageType":"combogrid", "nodeId":"sel_customer", "layoutPage":"", "sourceField":"fyj_base_customer.fyj_customer_name;fyj_customer_code;fyj_customer_id;", "targetField":"fyj_expected_flow_off.fyj_customer_name;fyj_customer_code;fyj_customer_id;", "whereSql":"fyj_base_customer.fyj_auditing in ('1','3')", "whereValue":"", "whereType":"", "isSame":"0", "isShowData":"1", "isMoreSelect":"0","isReadonly":"1","queryField":"","likeType":"all","fieldName":"fyj_expected_flow_off.fyj_customer_name"};
							JxSelect.createSelectWin(selcfg, this, 'node_fyj_expected_flow_off_form');
						}},
					{xtype:'trigger', fieldLabel:'收款单号', name:'fyj_expected_flow_off__fyj_src_code',
						anchor:'100%', triggerClass:'x-form-search-trigger',
						maxLength:500, allowBlank:false, labelStyle:'color:#0077FF;', labelSeparator:'*', editable:false,
						onTriggerClick: function() {
							var selcfg = {"pageType":"combogrid", "nodeId":"fyj_expected_flow", "layoutPage":"", "sourceField":"fyj_expected_flow.fyj_flow_code;fyj_flow_id", "targetField":"fyj_expected_flow_off.fyj_src_code;fyj_src_id", "whereSql":"fyj_expected_flow.fyj_customer_id = ? and fyj_expected_flow.fyj_auditing in ('1','3') and fyj_expected_flow.fyj_not_money > 0", "whereValue":"{fyj_expected_flow_off__fyj_customer_id}", "whereType":"string", "isSame":"0", "isShowData":"1", "isMoreSelect":"1","isReadonly":"1","queryField":"","likeType":"all","fieldName":"fyj_expected_flow_off.fyj_src_code"};
							JxSelect.createSelectWin(selcfg, this, 'node_fyj_expected_flow_off_form');
						}},
					{xtype:'numberfield', fieldLabel:'本次核销金额', name:'fyj_expected_flow_off__fyj_off_money', readOnly:true, anchor:'100%', maxLength:22},
					{xtype:'datefield', fieldLabel:'提交时间', name:'fyj_expected_flow_off__fyj_before_audit_date', format:'Y-m-d H:i:s', anchor:'100%', readOnly:true},
					{xtype:'hidden', fieldLabel:'客户id', name:'fyj_expected_flow_off__fyj_customer_id', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'编辑人id', name:'fyj_expected_flow_off__fyj_edit_userid', defaultval:'fun_getUserId()', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'客户编码', name:'fyj_expected_flow_off__fyj_customer_code', anchor:'100%'}
				]
			},{
				border:false,
				columnWidth:0.33,
				layout:'form',
				items:[
					{xtype:'textfield', fieldLabel:'核销单号', name:'fyj_expected_flow_off__fyj_flow_code', anchor:'100%', maxLength:50},
					{xtype:'textfield', fieldLabel:'业务员', name:'fyj_expected_flow_off__fyj_sales_user', readOnly:true, anchor:'100%', maxLength:70},
					{xtype:'numberfield', fieldLabel:'未核销金额', name:'fyj_expected_flow_off__fyj_not_money', readOnly:true, anchor:'100%', maxLength:22},
					{xtype:'numberfield', fieldLabel:'实际核销金额', name:'fyj_expected_flow_off__fyj_toff_money', allowBlank:false, labelStyle:'color:#0077FF;', labelSeparator:'*', anchor:'100%', maxLength:22},
					{xtype:'datefield', fieldLabel:'生效时间', name:'fyj_expected_flow_off__fyj_audit_date', format:'Y-m-d H:i:s', anchor:'100%', readOnly:true},
					{xtype:'hidden', fieldLabel:'主键', name:'fyj_expected_flow_off__fyj_off_id', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'编辑部门id', name:'fyj_expected_flow_off__fyj_edit_deptid', defaultval:'fun_getDeptId()', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'业务员id', name:'fyj_expected_flow_off__fyj_sales_userid', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'折让金额', name:'fyj_expected_flow_off__fyj_zr_money', defaultval:'0', anchor:'100%'}
				]
			},{
				border:false,
				columnWidth:0.33,
				layout:'form',
				items:[
					{xtype:'textfield', fieldLabel:'编辑人', name:'fyj_expected_flow_off__fyj_edit_user', defaultval:'fun_getUserName()', readOnly:true, anchor:'100%', maxLength:70},
					{xtype:'textfield', fieldLabel:'编辑部门', name:'fyj_expected_flow_off__fyj_edit_dept', defaultval:'fun_getDeptName()', readOnly:true, anchor:'100%', maxLength:50},
					{xtype:'datefield', fieldLabel:'编辑日期', name:'fyj_expected_flow_off__fyj_edit_date', defaultval:'fun_getToday()', format:'Y-m-d', allowBlank:false, labelStyle:'color:#0077FF;', labelSeparator:'*', anchor:'100%'},
					{xtype:'textfield', fieldLabel:'修改人', name:'fyj_expected_flow_off__fyj_modify_user', readOnly:true, anchor:'100%', maxLength:70},
					{xtype:'datefield', fieldLabel:'修改日期', name:'fyj_expected_flow_off__fyj_modify_date', format:'Y-m-d', anchor:'100%', readOnly:true},
					{xtype:'hidden', fieldLabel:'核销单id', name:'fyj_expected_flow_off__fyj_src_id', anchor:'100%'}
				]
			}
			]
		},{
			anchor:'100%',
			border:false,
			layout:'column',
			autoHeight:true,
			items:[{
				border:false,
				columnWidth:0.99,
				layout:'form',
				items:[
					{xtype:'textarea', fieldLabel:'备注', name:'fyj_expected_flow_off__fyj_memo', anchor:'100%', height:60, maxLength:200}
				]
			}
			]
		}]
	}];
	
	config.param = {
		items: items,
		funid: 'fyj_expected_flow_off'
	};

	config.param.formWidth = '100%';
	JxFormSub.formAddSub(config);

	config.eventcfg = {
    revokeOrder: function (data) {
        var self = this;
        var form = this.form
            var keyid = form.get('fyj_expected_flow_off__fyj_off_id');
        var record = form.myRecord;
        var auditing = form.get('fyj_expected_flow_off__fyj_auditing');
        if (auditing != '3') {
            JxHint.alert(jx.project.notcheck); //该单据未审核，不能执行
            return;
        }
        var hdcall = function () {
            var endcall = function (data) {
                record.set("fyj_expected_flow_off__fyj_auditing", "0");
                record.commit();
                self.form.loadRecord(record);
                self.initForm();
            };
            //发送请求
            var params = 'funid=fyj_expected_flow_off&eventcode=revokeOrder&keyid=' + keyid;
            Request.postRequest(params, endcall);
        }
        Ext.Msg.confirm(jx.base.hint, jx.project.checktip, function (btn) { //确定撤回当前记录吗
            if (btn == 'yes')
                hdcall();
        });
    }
}

config.initpage = function (formNode) {
    var form = formNode.page.getForm();

    var fyj_src_code_fild = form.findField('fyj_expected_flow_off__fyj_src_code');
    fyj_src_code_fild.on('change', function (event) {
        var fyj_src_code = fyj_src_code_fild.getValue();
        if (fyj_src_code && fyj_src_code.length > 0) {
            var fyj_src_id = form.findField('fyj_expected_flow_off__fyj_src_id').getValue();
            var params = 'funid=fyj_expected_flow_off&fyj_src_id=' + fyj_src_id + '&&pagetype=form&eventcode=getInfo';
            var endcall = function (data) {
                var fyj_not_money = data.fyj_not_money;
                form.findField('fyj_expected_flow_off__fyj_not_money').setValue(fyj_not_money);
            }
            Request.postRequest(params, endcall);
        } else {
            form.findField('fyj_expected_flow_off__fyj_not_money').setValue('0');
        }
    });

    var myForm = formNode.page.getForm();
    var event = formNode.event;

    event.on('aftercreate', function (formNode) {
        var myform = event.form;
        var self = this;
        //refreshForm()是定义在Formevent.js中的一个自定义通用方法，通过事件aftersave驱动对该方法的调用，完成表单刷新
        self.refreshForm();
        var grid = myform.myGrid;
        grid.getStore().reload();
    });

    event.on('aftersave', function (formNode) {
        var myform = event.form;
        var self = this;
        //refreshForm()是定义在Formevent.js中的一个自定义通用方法，通过事件aftersave驱动对该方法的调用，完成表单刷新
        self.refreshForm();
        var grid = myform.myGrid;
        grid.getStore().reload();
    });

    event.on('afteraudit', function (formNode) {
        var myform = event.form;
        var self = this;
        //refreshForm()是定义在Formevent.js中的一个自定义通用方法，通过事件aftersave驱动对该方法的调用，完成表单刷新
        var grid = myform.myGrid;
        grid.getStore().reload();
        self.refreshForm();
    });
}
	
	return new Jxstar.FormNode(config);
}