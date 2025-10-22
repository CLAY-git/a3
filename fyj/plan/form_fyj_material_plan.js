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
					{xtype:'combo', fieldLabel:'状态', name:'fyj_material_plan__fyj_auditing',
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
					{xtype:'trigger', fieldLabel:'经手人', name:'fyj_material_plan__fyj_sales_user',
						anchor:'100%', triggerClass:'x-form-search-trigger',
						maxLength:70, editable:false,
						onTriggerClick: function() {
							var selcfg = {"pageType":"combogrid", "nodeId":"fyj_base_employee", "layoutPage":"/public/layout/layout_tree.js", "sourceField":"fyj_base_employee.fyj_employee_id;fyj_base_employee.fyj_employee_name", "targetField":"fyj_material_plan.fyj_sales_userid;fyj_sales_user;", "whereSql":"fyj_base_employee.fyj_auditing in ('1','3') and fyj_base_employee.fyj_is_out = '1'", "whereValue":"", "whereType":"", "isSame":"0", "isShowData":"1", "isMoreSelect":"0","isReadonly":"1","queryField":"","likeType":"all","fieldName":"fyj_material_plan.fyj_sales_user"};
							JxSelect.createSelectWin(selcfg, this, 'node_fyj_material_plan_form');
						}},
					{xtype:'datefield', fieldLabel:'修改时间', name:'fyj_material_plan__fyj_modify_date', format:'Y-m-d', anchor:'100%', readOnly:true},
					{xtype:'hidden', fieldLabel:'主键', name:'fyj_material_plan__fyj_plan_id', anchor:'100%'}
				]
			},{
				border:false,
				columnWidth:0.33,
				layout:'form',
				items:[
					{xtype:'textfield', fieldLabel:'计划单号', name:'fyj_material_plan__fyj_plan_code', readOnly:true, anchor:'100%', maxLength:50},
					{xtype:'textfield', fieldLabel:'编辑部门', name:'fyj_material_plan__fyj_edit_dept', defaultval:'fun_getDeptName()', readOnly:true, anchor:'100%', maxLength:50},
					{xtype:'textfield', fieldLabel:'修改人', name:'fyj_material_plan__fyj_modify_user', readOnly:true, anchor:'100%', maxLength:70},
					{xtype:'hidden', fieldLabel:'编辑人id', name:'fyj_material_plan__fyj_edit_userid', defaultval:'fun_getUserId()', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'经手人id', name:'fyj_material_plan__fyj_sales_userid', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'编辑部门id', name:'fyj_material_plan__fyj_edit_deptid', defaultval:'fun_getDeptId()', anchor:'100%'}
				]
			},{
				border:false,
				columnWidth:0.33,
				layout:'form',
				items:[
					{xtype:'textfield', fieldLabel:'编辑人', name:'fyj_material_plan__fyj_edit_user', defaultval:'fun_getUserName()', readOnly:true, anchor:'100%', maxLength:70},
					{xtype:'datefield', fieldLabel:'编辑日期', name:'fyj_material_plan__fyj_edit_date', defaultval:'fun_getToday()', format:'Y-m-d', anchor:'100%', readOnly:true}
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
					{xtype:'textarea', fieldLabel:'备注', name:'fyj_material_plan__fyj_memo', anchor:'100%', height:60, maxLength:200}
				]
			}
			]
		}]
	}];
	
	config.param = {
		items: items,
		funid: 'fyj_material_plan'
	};

	config.param.formWidth = '100%';
	JxFormSub.formAddTab(config);

	config.eventcfg = {

	reloadPlan: function() { 
        
        var self = this;
		var myform = this.form;
		var fyj_plan_id = myform.get("fyj_material_plan__fyj_plan_id");
        var params = 'funid=fyj_material_plan&fyj_plan_id='+ fyj_plan_id +'&pagetype=form&eventcode=reloadPlan';

        var endcall = function(data) {
			//重新加载数据
			var subps = self.page.subgrids;
			if (subps == null || subps.length == 0) return true;
            for (var i = 0; i < subps.length; i++) {
                var subgrid = subps[i].getComponent(0);
                subgrid.getStore().reload();
            }
		};
	    //发送请求
		Request.postRequest(params, endcall);
        
    }

};
	
	return new Jxstar.FormNode(config);
}