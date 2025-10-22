Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};
	
	var Dataaudit = Jxstar.findComboData('audit');
	var Datafyj_pick_state = Jxstar.findComboData('fyj_pick_state');
	var Datafyj_work_state = Jxstar.findComboData('fyj_work_state');
	var Datafyj_in_state = Jxstar.findComboData('fyj_in_state');
	var items = [{
		border:false,
		layout:'form',
		autoHeight:true,
		cls:'x-form-main',
		items:[{
			anchor:'100%',
			border:false,
			layout:'column',
			baseCls:'xf-panel',
			iconCls:'x-tool-toggle', 
			title:'单据信息',
			collapsible:false,
			collapsed:false,
			autoHeight:true,
			items:[{
				border:false,
				columnWidth:0.33,
				layout:'form',
				items:[
					{xtype:'combo', fieldLabel:'状态', name:'fyj_work_order__fyj_auditing',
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
					{xtype:'trigger', fieldLabel:'生产部门', name:'fyj_work_order__fyj_product_dept',
						anchor:'100%', triggerClass:'x-form-search-trigger',
						maxLength:50, editable:false,
						onTriggerClick: function() {
							var selcfg = {"pageType":"combogrid", "nodeId":"sys_dept", "layoutPage":"/public/layout/layout_tree.js", "sourceField":"sys_dept.dept_name;dept_id", "targetField":"fyj_work_order.fyj_product_dept;fyj_product_deptid", "whereSql":"", "whereValue":"", "whereType":"", "isSame":"0", "isShowData":"1", "isMoreSelect":"0","isReadonly":"1","queryField":"","likeType":"all","fieldName":"fyj_work_order.fyj_product_dept"};
							JxSelect.createSelectWin(selcfg, this, 'node_fyj_work_order_form');
						}},
					{xtype:'hidden', fieldLabel:'小组', name:'fyj_work_order__fyj_team_name', anchor:'100%'},
					{xtype:'datefield', fieldLabel:'提交时间', name:'fyj_work_order__fyj_before_audit_date', format:'Y-m-d H:i:s', anchor:'100%', readOnly:true},
					{xtype:'datefield', fieldLabel:'生效时间', name:'fyj_work_order__fyj_audit_date', format:'Y-m-d H:i:s', anchor:'100%', readOnly:true},
					{xtype:'hidden', fieldLabel:'客户id', name:'fyj_work_order__fyj_customer_id', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'工艺路线id', name:'fyj_work_order__fyj_route_id', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'业务员id', name:'fyj_work_order__fyj_sales_userid', anchor:'100%'}
				]
			},{
				border:false,
				columnWidth:0.33,
				layout:'form',
				items:[
					{xtype:'textfield', fieldLabel:'生产单号', name:'fyj_work_order__fyj_work_code', readOnly:true, anchor:'100%', maxLength:50},
					{xtype:'datefield', fieldLabel:'编辑日期', name:'fyj_work_order__fyj_edit_date', defaultval:'fun_getToday()', format:'Y-m-d', allowBlank:false, labelStyle:'color:#0077FF;', labelSeparator:'*', anchor:'100%'},
					{xtype:'textfield', fieldLabel:'修改人', name:'fyj_work_order__fyj_modify_user', readOnly:true, anchor:'100%', maxLength:70},
					{xtype:'hidden', fieldLabel:'是否生产入库检验', name:'fyj_work_order__fyj_work_check', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'质检通过数', name:'fyj_work_order__fyj_quality_pass_num', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'质检返工数', name:'fyj_work_order__fyj_quality_loss_num', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'订单id', name:'fyj_work_order__fyj_order_id', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'主键', name:'fyj_work_order__fyj_work_id', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'订单明细id', name:'fyj_work_order__fyj_order_det_id', anchor:'100%'}
				]
			},{
				border:false,
				columnWidth:0.33,
				layout:'form',
				items:[
					{xtype:'textfield', fieldLabel:'编辑部门', name:'fyj_work_order__fyj_edit_dept', defaultval:'fun_getDeptName()', readOnly:true, anchor:'100%', maxLength:50},
					{xtype:'textfield', fieldLabel:'编辑人', name:'fyj_work_order__fyj_edit_user', defaultval:'fun_getUserName()', readOnly:true, anchor:'100%', maxLength:70},
					{xtype:'hidden', fieldLabel:'是否从计划中来', name:'fyj_work_order__fyj_is_plan', anchor:'100%'},
					{xtype:'datefield', fieldLabel:'修改时间', name:'fyj_work_order__fyj_modify_date', format:'Y-m-d', anchor:'100%', readOnly:true},
					{xtype:'hidden', fieldLabel:'编辑人id', name:'fyj_work_order__fyj_edit_userid', defaultval:'fun_getUserId()', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'生产部门id', name:'fyj_work_order__fyj_product_deptid', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'计划数量', name:'fyj_work_order__fyj_plan_num', defaultval:'0', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'小组id', name:'fyj_work_order__fyj_team_id', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'车间计划id', name:'fyj_work_order__fyj_plan_id', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'货品id', name:'fyj_work_order__fyj_product_id', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'编辑部门id', name:'fyj_work_order__fyj_edit_deptid', defaultval:'fun_getDeptId()', anchor:'100%'}
				]
			}
			]
		},{
			anchor:'100%',
			border:false,
			layout:'column',
			baseCls:'xf-panel',
			iconCls:'x-tool-toggle', 
			title:'货品信息',
			collapsible:false,
			collapsed:false,
			autoHeight:true,
			items:[{
				border:false,
				columnWidth:0.33,
				layout:'form',
				items:[
					{xtype:'trigger', fieldLabel:'货品编码', name:'fyj_work_order__fyj_product_code',
						anchor:'100%', triggerClass:'x-form-search-trigger',
						maxLength:100, allowBlank:false, labelStyle:'color:#0077FF;', labelSeparator:'*', editable:false,
						onTriggerClick: function() {
							var selcfg = {"pageType":"combogrid", "nodeId":"fyj_sel_product_work", "layoutPage":"", "sourceField":"fyj_base_product_cfg.fyj_product_code;fyj_product_name;fyj_product_size;fyj_product_type;fyj_store_unit;fyj_product_id;fyj_work_check;fyj_process_route.fyj_route_name;fyj_route_id", "targetField":"fyj_work_order.fyj_product_code;fyj_product_name;fyj_product_size;fyj_product_type;fyj_unit;fyj_product_id;fyj_work_check;fyj_route_name;fyj_route_id", "whereSql":"ifnull(fyj_base_product_cfg.fyj_not_store,'0') = '0' and ifnull(fyj_base_product_cfg.fyj_enable_state,'1') = '1'", "whereValue":"", "whereType":"", "isSame":"0", "isShowData":"1", "isMoreSelect":"0","isReadonly":"1","queryField":"","likeType":"all","fieldName":"fyj_work_order.fyj_product_code"};
							JxSelect.createSelectWin(selcfg, this, 'node_fyj_work_order_form');
						}},
					{xtype:'textfield', fieldLabel:'规格', name:'fyj_work_order__fyj_product_type', readOnly:true, anchor:'100%', maxLength:100}
				]
			},{
				border:false,
				columnWidth:0.33,
				layout:'form',
				items:[
					{xtype:'textfield', fieldLabel:'货品名称', name:'fyj_work_order__fyj_product_name', readOnly:true, anchor:'100%', maxLength:150},
					{xtype:'textfield', fieldLabel:'单位', name:'fyj_work_order__fyj_unit', readOnly:true, anchor:'100%', maxLength:50}
				]
			},{
				border:false,
				columnWidth:0.33,
				layout:'form',
				items:[
					{xtype:'textfield', fieldLabel:'型号', name:'fyj_work_order__fyj_product_size', readOnly:true, anchor:'100%', maxLength:100},
					{xtype:'textfield', fieldLabel:'工艺路线', name:'fyj_work_order__fyj_route_name', readOnly:true, anchor:'100%', maxLength:50}
				]
			}
			]
		},{
			anchor:'100%',
			border:false,
			layout:'column',
			baseCls:'xf-panel',
			iconCls:'x-tool-toggle', 
			title:'生产信息',
			collapsible:false,
			collapsed:false,
			autoHeight:true,
			items:[{
				border:false,
				columnWidth:0.33,
				layout:'form',
				items:[
					{xtype:'numberfield', fieldLabel:'生产数量', name:'fyj_work_order__fyj_work_num', allowBlank:false, labelStyle:'color:#0077FF;', labelSeparator:'*', anchor:'100%', maxLength:22},
					{xtype:'numberfield', fieldLabel:'生产完工数', name:'fyj_work_order__fyj_yet_num', defaultval:'0', readOnly:true, anchor:'100%', maxLength:22},
					{xtype:'numberfield', fieldLabel:'生产入库数', name:'fyj_work_order__fyj_in_yet_num', defaultval:'0', readOnly:true, anchor:'100%', maxLength:22}
				]
			},{
				border:false,
				columnWidth:0.33,
				layout:'form',
				items:[
					{xtype:'hidden', fieldLabel:'完工质检数量', name:'fyj_work_order__fyj_quality_num', defaultval:'0', anchor:'100%'},
					{xtype:'numberfield', fieldLabel:'生产未完工数', name:'fyj_work_order__fyj_not_num', defaultval:'0', readOnly:true, anchor:'100%', maxLength:22},
					{xtype:'numberfield', fieldLabel:'生产未入库数', name:'fyj_work_order__fyj_in_not_num', defaultval:'0', readOnly:true, anchor:'100%', maxLength:22}
				]
			},{
				border:false,
				columnWidth:0.33,
				layout:'form',
				items:[
					{xtype:'combo', fieldLabel:'领料状态', name:'fyj_work_order__fyj_pick_state', defaultval:'1',
						anchor:'100%', readOnly:true, editable:false,
						store: new Ext.data.SimpleStore({
							fields:['value','text'],
							data: Datafyj_pick_state
						}),
						emptyText: jx.star.select,
						mode: 'local',
						triggerAction: 'all',
						valueField: 'value',
						displayField: 'text',
						value: Datafyj_pick_state[0][0]},
					{xtype:'combo', fieldLabel:'生产状态', name:'fyj_work_order__fyj_work_state', defaultval:'1',
						anchor:'100%', readOnly:true, editable:false,
						store: new Ext.data.SimpleStore({
							fields:['value','text'],
							data: Datafyj_work_state
						}),
						emptyText: jx.star.select,
						mode: 'local',
						triggerAction: 'all',
						valueField: 'value',
						displayField: 'text',
						value: Datafyj_work_state[0][0]},
					{xtype:'combo', fieldLabel:'入库状态', name:'fyj_work_order__fyj_in_state', defaultval:'1',
						anchor:'100%', readOnly:true, editable:false,
						store: new Ext.data.SimpleStore({
							fields:['value','text'],
							data: Datafyj_in_state
						}),
						emptyText: jx.star.select,
						mode: 'local',
						triggerAction: 'all',
						valueField: 'value',
						displayField: 'text',
						value: Datafyj_in_state[0][0]}
				]
			}
			]
		},{
			anchor:'100%',
			border:false,
			layout:'column',
			baseCls:'xf-panel',
			iconCls:'x-tool-toggle', 
			title:'订单信息',
			collapsible:true,
			collapsed:true,
			autoHeight:true,
			items:[{
				border:false,
				columnWidth:0.33,
				layout:'form',
				items:[
					{xtype:'textfield', fieldLabel:'订单号', name:'fyj_work_order__fyj_order_code', readOnly:true, anchor:'100%', maxLength:200},
					{xtype:'textfield', fieldLabel:'业务员', name:'fyj_work_order__fyj_sales_user', readOnly:true, anchor:'100%', maxLength:70},
					{xtype:'numberfield', fieldLabel:'订单数量', name:'fyj_work_order__fyj_order_num', defaultval:'0', readOnly:true, anchor:'100%', maxLength:22}
				]
			},{
				border:false,
				columnWidth:0.33,
				layout:'form',
				items:[
					{xtype:'textfield', fieldLabel:'客户名称', name:'fyj_work_order__fyj_customer_name', readOnly:true, anchor:'100%', maxLength:400},
					{xtype:'textfield', fieldLabel:'客户订单号', name:'fyj_work_order__fyj_customer_order', readOnly:true, anchor:'100%', maxLength:400}
				]
			},{
				border:false,
				columnWidth:0.33,
				layout:'form',
				items:[
					{xtype:'textfield', fieldLabel:'客户编码', name:'fyj_work_order__fyj_customer_code', readOnly:true, anchor:'100%', maxLength:200},
					{xtype:'datefield', fieldLabel:'预计交货日期', name:'fyj_work_order__fyj_delivery_date', format:'Y-m-d', anchor:'100%', readOnly:true}
				]
			}
			]
		}]
	}];
	
	config.param = {
		items: items,
		funid: 'fyj_work_order'
	};

	config.param.formWidth = '100%';
	JxFormSub.formAddTab(config);

	config.initpage = function (formNode) {

    var myForm = formNode.page.getForm();
    var event = formNode.event;
    var page = formNode.page;
    var txtfyj_work_num = myForm.findField('fyj_work_order__fyj_work_num');
    txtfyj_work_num.on('change', function (field) {
        var myForm = formNode.page.getForm();
        var fyj_work_num = myForm.findField('fyj_work_order__fyj_work_num').getValue();
        myForm.findField('fyj_work_order__fyj_not_num').setValue(fyj_work_num);
        myForm.findField('fyj_work_order__fyj_in_not_num').setValue(fyj_work_num);
    });

    event.on('aftersave', function (formNode) {
        var myform = event.form;
        var self = this;
        //refreshForm()是定义在Formevent.js中的一个自定义通用方法，通过事件aftersave驱动对该方法的调用，完成表单刷新
        var subps = self.page.subgrids;
        if (subps == null || subps.length == 0)
            return true;
        for (var i = 0; i < subps.length; i++) {
            var subgrid = subps[i].getComponent(0);
            subgrid.getStore().reload();
        }
    });
    event.on('aftercreate', function (formNode) {
        var myform = event.form;
        var self = this;
        var subps = self.page.subgrids;
        if (subps == null || subps.length == 0)
            return true;
        for (var i = 0; i < subps.length; i++) {
            var subgrid = subps[i].getComponent(0);
            subgrid.getStore().reload();
        }
    });
    
    event.on('afteraudit', function (formNode) {
        var myform = event.form;
        var self = this;
        //refreshForm()是定义在Formevent.js中的一个自定义通用方法，通过事件aftersave驱动对该方法的调用，完成表单刷新
        var grid = myform.myGrid;
        grid.getStore().reload();
        self.refreshForm();
    });
};

config.eventcfg = {

    reloadPick: function () {

        var self = this;
        var myform = this.form;
        var fyj_work_id = myform.get("fyj_work_order__fyj_work_id");
        var params = 'funid=fyj_work_order&fyj_work_id=' + fyj_work_id + '&pagetype=form&eventcode=reloadPick';

        var endcall = function (data) {
            //重新加载数据
            var subps = self.page.subgrids;
            if (subps == null || subps.length == 0)
                return true;
            for (var i = 0; i < subps.length; i++) {
                var subgrid = subps[i].getComponent(0);
                subgrid.getStore().reload();
            }
        };
        //发送请求
        Request.postRequest(params, endcall);

    },
	
    reloadProcess: function () {

        var self = this;
        var myform = this.form;
        var fyj_work_id = myform.get("fyj_work_order__fyj_work_id");
        var params = 'funid=fyj_work_order&fyj_work_id=' + fyj_work_id + '&pagetype=form&eventcode=reloadProcess';

        var endcall = function (data) {
            //重新加载数据
            var subps = self.page.subgrids;
            if (subps == null || subps.length == 0)
                return true;
            for (var i = 0; i < subps.length; i++) {
                var subgrid = subps[i].getComponent(0);
                subgrid.getStore().reload();
            }
        };
        //发送请求
        Request.postRequest(params, endcall);

    },
    createPick: function () {

        var self = this;
        var myform = this.form;
        var fyj_work_state = myform.get("fyj_work_order__fyj_work_state");
        var fyj_in_state = myform.get("fyj_work_order__fyj_in_state");
        var fyj_work_id = myform.get("fyj_work_order__fyj_work_id");
        var fyj_pick_state = myform.get("fyj_work_order__fyj_pick_state");
        if (fyj_work_state == '3') {
            JxHint.alert(jx.project.tip125); //该生产工单已完工，不能执行
            return false;
        }
        if (fyj_in_state == '3') {
            JxHint.alert(jx.project.tip126); //该生产工单已完成入库，不能执行
            return false;
        }
        if (fyj_pick_state == '3') {
            JxHint.alert(jx.project.tip127); //该生产工单已完成领料，不能执行
            return false;
        }
        var params = 'funid=fyj_work_order&keyid=' + fyj_work_id + '&pagetype=form&eventcode=createPick';

        var endcall = function (data) {
            var where_sql = data.where_sql;
            //有生成采购单,打开采购单页面
            if (where_sql && where_sql != '') {
                var nodeId = 'fyj_work_pick';
                var pageParam = {
                    whereSql: where_sql,
                    whereValue: '',
                    whereType: ''
                };
                Jxstar.createNode(nodeId, pageParam);
            }
            self.grid.getStore().reload();
        };
        //发送请求
        Request.postRequest(params, endcall);

    }
};
	
	return new Jxstar.FormNode(config);
}