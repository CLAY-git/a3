Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};
	
	var Dataaudit = Jxstar.findComboData('audit');
	var Datayesno = Jxstar.findComboData('yesno');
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
					{xtype:'combo', fieldLabel:'状态', name:'fyj_product_bom__fyj_auditing',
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
					{xtype:'trigger', fieldLabel:'父件货品名称', name:'fyj_product_bom__fyj_product_name',
						anchor:'100%', triggerClass:'x-form-search-trigger',
						maxLength:150, allowBlank:false, labelStyle:'color:#0077FF;', labelSeparator:'*', editable:false,
						onTriggerClick: function() {
							var selcfg = {"pageType":"combogrid", "nodeId":"fyj_sel_product_store", "layoutPage":"/public/layout/layout_tree.js", "sourceField":"fyj_base_product_cfg.fyj_product_code;fyj_product_name;fyj_product_size;fyj_unit;fyj_product_id;fyj_product_type;fyj_type_name;fyj_type_code;fyj_type_id", "targetField":"fyj_product_bom.fyj_product_code;fyj_product_name;fyj_product_size;fyj_unit;fyj_product_id;fyj_product_type;fyj_type_name;fyj_type_code;fyj_type_id", "whereSql":"fyj_base_product_cfg.fyj_is_work = '1'", "whereValue":"", "whereType":"", "isSame":"0", "isShowData":"1", "isMoreSelect":"0","isReadonly":"1","queryField":"","likeType":"all","fieldName":"fyj_product_bom.fyj_product_name"};
							JxSelect.createSelectWin(selcfg, this, 'node_fyj_product_bom_form');
						}},
					{xtype:'textfield', fieldLabel:'规格', name:'fyj_product_bom__fyj_product_type', readOnly:true, anchor:'100%', maxLength:100},
					{xtype:'textfield', fieldLabel:'版本号', name:'fyj_product_bom__fyj_version_no', allowBlank:false, labelStyle:'color:#0077FF;', labelSeparator:'*', anchor:'100%', maxLength:50},
					{xtype:'combo', fieldLabel:'默认BOM', name:'fyj_product_bom__fyj_is_default', defaultval:'1',
						anchor:'100%', editable:false,
						store: new Ext.data.SimpleStore({
							fields:['value','text'],
							data: Datayesno
						}),
						emptyText: jx.star.select,
						mode: 'local',
						triggerAction: 'all',
						valueField: 'value',
						displayField: 'text',
						value: Datayesno[0][0]},
					{xtype:'hidden', fieldLabel:'编辑人id', name:'fyj_product_bom__fyj_edit_userid', defaultval:'fun_getUserId()', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'父级货品id', name:'fyj_product_bom__fyj_product_id', anchor:'100%'}
				]
			},{
				border:false,
				columnWidth:0.33,
				layout:'form',
				items:[
					{xtype:'textfield', fieldLabel:'单号', name:'fyj_product_bom__fyj_bom_code', anchor:'100%', maxLength:50},
					{xtype:'textfield', fieldLabel:'父件货品编码', name:'fyj_product_bom__fyj_product_code', readOnly:true, anchor:'100%', maxLength:100},
					{xtype:'textfield', fieldLabel:'型号', name:'fyj_product_bom__fyj_product_size', readOnly:true, anchor:'100%', maxLength:100},
					{xtype:'textfield', fieldLabel:'单位', name:'fyj_product_bom__fyj_unit', readOnly:true, anchor:'100%', maxLength:50},
					{xtype:'numberfield', fieldLabel:'库存可用量', name:'v_order_total_use_store__fyj_out_use_num', readOnly:true, anchor:'100%', maxLength:22},
					{xtype:'hidden', fieldLabel:'主键', name:'fyj_product_bom__fyj_bom_id', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'类别ID', name:'fyj_product_bom__fyj_type_id', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'类别名称', name:'fyj_product_bom__fyj_type_name', anchor:'100%'}
				]
			},{
				border:false,
				columnWidth:0.33,
				layout:'form',
				items:[
					{xtype:'textfield', fieldLabel:'编辑人', name:'fyj_product_bom__fyj_edit_user', defaultval:'fun_getUserName()', readOnly:true, anchor:'100%', maxLength:70},
					{xtype:'datefield', fieldLabel:'编辑日期', name:'fyj_product_bom__fyj_edit_date', defaultval:'fun_getToday()', format:'Y-m-d', anchor:'100%', readOnly:true},
					{xtype:'textfield', fieldLabel:'编辑部门', name:'fyj_product_bom__fyj_edit_dept', defaultval:'fun_getDeptName()', readOnly:true, anchor:'100%', maxLength:50},
					{xtype:'textfield', fieldLabel:'修改人', name:'fyj_product_bom__fyj_modify_user', readOnly:true, anchor:'100%', maxLength:70},
					{xtype:'datefield', fieldLabel:'修改时间', name:'fyj_product_bom__fyj_modify_date', format:'Y-m-d', anchor:'100%', readOnly:true},
					{xtype:'hidden', fieldLabel:'已停用', name:'fyj_product_bom__is_invalid', defaultval:'0', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'编辑部门id', name:'fyj_product_bom__fyj_edit_deptid', defaultval:'fun_getDeptId()', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'类别编号', name:'fyj_product_bom__fyj_type_code', anchor:'100%'}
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
					{xtype:'textarea', fieldLabel:'备注', name:'fyj_product_bom__fyj_memo', anchor:'100%', height:60, maxLength:200}
				]
			}
			]
		}]
	}];
	
	config.param = {
		items: items,
		funid: 'fyj_product_bom'
	};

	config.param.formWidth = '100%';
	JxFormSub.formAddSub(config);

	
	
	return new Jxstar.FormNode(config);
}