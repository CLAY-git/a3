Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};
	
	var Dataaudit = Jxstar.findComboData('audit');
	var Datafyj_back_type = Jxstar.findComboData('fyj_back_type');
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
					{xtype:'combo', fieldLabel:'状态', name:'fyj_work_replenish_back__fyj_auditing',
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
					{xtype:'trigger', fieldLabel:'仓库', name:'fyj_work_replenish_back__fyj_house_name',
						anchor:'100%', triggerClass:'x-form-search-trigger',
						maxLength:50, allowBlank:false, labelStyle:'color:#0077FF;', labelSeparator:'*', editable:false,
						onTriggerClick: function() {
							var selcfg = {"pageType":"combogrid", "nodeId":"fyj_base_house", "layoutPage":"/public/layout/layout_tree.js", "sourceField":"fyj_base_house.fyj_house_name;fyj_house_id;", "targetField":"fyj_work_replenish_back.fyj_house_name;fyj_house_id;", "whereSql":"fyj_base_house.fyj_house_type = '0'", "whereValue":"", "whereType":"", "isSame":"0", "isShowData":"1", "isMoreSelect":"0","isReadonly":"1","queryField":"","likeType":"all","fieldName":"fyj_work_replenish_back.fyj_house_name"};
							JxSelect.createSelectWin(selcfg, this, 'node_fyj_work_replenish_back_form');
						}},
					{xtype:'trigger', fieldLabel:'生产单号', name:'fyj_work_replenish_back__fyj_work_code',
						anchor:'100%', triggerClass:'x-form-search-trigger',
						maxLength:50, allowBlank:false, labelStyle:'color:#0077FF;', labelSeparator:'*', editable:false,
						onTriggerClick: function() {
							var selcfg = {"pageType":"combogrid", "nodeId":"fyj_work_order", "layoutPage":"", "sourceField":"fyj_work_order.fyj_work_code;fyj_work_id", "targetField":"fyj_work_replenish_back.fyj_work_code;fyj_work_id", "whereSql":"fyj_work_order.fyj_pick_state in ('2','3')", "whereValue":"", "whereType":"", "isSame":"0", "isShowData":"1", "isMoreSelect":"0","isReadonly":"1","queryField":"","likeType":"all","fieldName":"fyj_work_replenish_back.fyj_work_code"};
							JxSelect.createSelectWin(selcfg, this, 'node_fyj_work_replenish_back_form');
						}},
					{xtype:'combo', fieldLabel:'退料类型', name:'fyj_work_replenish_back__fyj_back_type', defaultval:'1',
						anchor:'100%', editable:false, allowBlank:false, labelStyle:'color:#0077FF;', labelSeparator:'*',
						store: new Ext.data.SimpleStore({
							fields:['value','text'],
							data: Datafyj_back_type
						}),
						emptyText: jx.star.select,
						mode: 'local',
						triggerAction: 'all',
						valueField: 'value',
						displayField: 'text',
						value: Datafyj_back_type[0][0]},
					{xtype:'hidden', fieldLabel:'生产单id', name:'fyj_work_replenish_back__fyj_work_id', anchor:'100%'},
					{xtype:'datefield', fieldLabel:'提交时间', name:'fyj_work_replenish_back__fyj_before_audit_date', format:'Y-m-d H:i:s', anchor:'100%', readOnly:true},
					{xtype:'hidden', fieldLabel:'主键', name:'fyj_work_replenish_back__fyj_back_id', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'仓库id', name:'fyj_work_replenish_back__fyj_house_id', anchor:'100%'}
				]
			},{
				border:false,
				columnWidth:0.33,
				layout:'form',
				items:[
					{xtype:'textfield', fieldLabel:'退仓单号', name:'fyj_work_replenish_back__fyj_back_code', anchor:'100%', maxLength:50},
					{xtype:'trigger', fieldLabel:'经手人', name:'fyj_work_replenish_back__fyj_sales_user', defaultval:'fun_getEmployeeName()',
						anchor:'100%', triggerClass:'x-form-search-trigger',
						maxLength:70, editable:false,
						onTriggerClick: function() {
							var selcfg = {"pageType":"combogrid", "nodeId":"fyj_base_employee", "layoutPage":"/public/layout/layout_tree.js", "sourceField":"fyj_base_employee.fyj_employee_id;fyj_base_employee.fyj_employee_name", "targetField":"fyj_work_replenish_back.fyj_sales_userid;fyj_sales_user;", "whereSql":"fyj_base_employee.fyj_auditing in ('1','3') and fyj_base_employee.fyj_is_out = '1'", "whereValue":"", "whereType":"", "isSame":"0", "isShowData":"1", "isMoreSelect":"0","isReadonly":"1","queryField":"","likeType":"all","fieldName":"fyj_work_replenish_back.fyj_sales_user"};
							JxSelect.createSelectWin(selcfg, this, 'node_fyj_work_replenish_back_form');
						}},
					{xtype:'numberfield', fieldLabel:'总金额', name:'fyj_work_replenish_back__fyj_total_money', readOnly:true, anchor:'100%', maxLength:22},
					{xtype:'textfield', fieldLabel:'修改人', name:'fyj_work_replenish_back__fyj_modify_user', readOnly:true, anchor:'100%', maxLength:70},
					{xtype:'hidden', fieldLabel:'经手人id', name:'fyj_work_replenish_back__fyj_sales_userid', defaultval:'fun_getEmployeeId()', anchor:'100%'},
					{xtype:'datefield', fieldLabel:'生效时间', name:'fyj_work_replenish_back__fyj_audit_date', format:'Y-m-d H:i:s', anchor:'100%', readOnly:true},
					{xtype:'hidden', fieldLabel:'编辑人id', name:'fyj_work_replenish_back__fyj_edit_userid', defaultval:'fun_getUserId()', anchor:'100%'}
				]
			},{
				border:false,
				columnWidth:0.33,
				layout:'form',
				items:[
					{xtype:'textfield', fieldLabel:'编辑人', name:'fyj_work_replenish_back__fyj_edit_user', defaultval:'fun_getUserName()', readOnly:true, anchor:'100%', maxLength:70},
					{xtype:'textfield', fieldLabel:'编辑部门', name:'fyj_work_replenish_back__fyj_edit_dept', defaultval:'fun_getDeptName()', readOnly:true, anchor:'100%', maxLength:50},
					{xtype:'datefield', fieldLabel:'编辑日期', name:'fyj_work_replenish_back__fyj_edit_date', defaultval:'fun_getToday()', format:'Y-m-d', allowBlank:false, labelStyle:'color:#0077FF;', labelSeparator:'*', anchor:'100%'},
					{xtype:'datefield', fieldLabel:'修改时间', name:'fyj_work_replenish_back__fyj_modify_date', format:'Y-m-d', anchor:'100%', readOnly:true},
					{xtype:'hidden', fieldLabel:'修改人id', name:'fyj_work_replenish_back__fyj_modify_userid', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'编辑部门id', name:'fyj_work_replenish_back__fyj_edit_deptid', defaultval:'fun_getDeptId()', anchor:'100%'}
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
					{xtype:'textarea', fieldLabel:'备注', name:'fyj_work_replenish_back__fyj_memo', anchor:'100%', height:60, maxLength:200}
				]
			}
			]
		}]
	}];
	
	config.param = {
		items: items,
		funid: 'fyj_work_replenish_back'
	};

	config.param.formWidth = '100%';
	JxFormSub.formAddSub(config);

	config.initpage = function(formNode){
	
	var myForm = formNode.page.getForm();
	var event = formNode.event;
  	
    event.on('aftercreate', function(formNode) {
        var myform = event.form;
		var self = this;
        //refreshForm()是定义在Formevent.js中的一个自定义通用方法，通过事件aftersave驱动对该方法的调用，完成表单刷新
	    self.refreshForm();
        var grid = myform.myGrid;
 		grid.getStore().reload();
    });
    
    event.on('aftersave', function(formNode) {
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
};
	
	return new Jxstar.FormNode(config);
}