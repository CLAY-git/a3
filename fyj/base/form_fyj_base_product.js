Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};
	
	var Dataaudit = Jxstar.findComboData('audit');
	var Datayesno = Jxstar.findComboData('yesno');
	var Datashelf_unit = Jxstar.findComboData('shelf_unit');
	var items = [{
		border:false,
		layout:'form',
		autoHeight:true,
		cls:'x-form-main',
		items:[{
			baseCls:'xf-panel',
			iconCls:'x-tool-toggle', 
			title:'基础信息',
			collapsible:false,
			collapsed:false,
			items:[{
			anchor:'100%',
			border:false,
			layout:'column',
			autoHeight:true,
			items:[{
				border:false,
				columnWidth:0.2475,
				layout:'form',
				items:[
					{xtype:'combo', fieldLabel:'状态', name:'fyj_base_product__fyj_auditing',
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
					{xtype:'textfield', fieldLabel:'货品名称', name:'fyj_base_product__fyj_product_name', allowBlank:false, labelStyle:'color:#0077FF;', labelSeparator:'*', anchor:'100%', maxLength:150},
					{xtype:'textfield', fieldLabel:'型号', name:'fyj_base_product__fyj_product_size', anchor:'100%', maxLength:100},
					{xtype:'textfield', fieldLabel:'品牌', name:'fyj_base_product__fyj_brand', anchor:'100%', maxLength:100},
					{xtype:'combo', fieldLabel:'采购单位', name:'fyj_base_product__fyj_pur_unit',
						anchor:'100%', readOnly:true, triggerClass:'x-form-search-trigger',
						maxLength:50, editable:true,
						listeners:{afterrender: function(combo) {
							JxSelect.initCombo('fyj_base_product', combo, 'node_fyj_base_product_form');
						}}},
					{xtype:'combo', fieldLabel:'不计库存？', name:'fyj_base_product__fyj_not_store', defaultval:'0',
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
					{xtype:'trigger', fieldLabel:'默认供应商', name:'fyj_base_product__fyj_provider',
						anchor:'100%', triggerClass:'x-form-search-trigger',
						maxLength:50, editable:false,
						onTriggerClick: function() {
							var selcfg = {"pageType":"combogrid", "nodeId":"fyj_base_supplier", "layoutPage":"", "sourceField":"fyj_base_supplier.fyj_supplier_id;fyj_supplier_name;fyj_supplier_code;", "targetField":"fyj_base_product.fyj_provider_id;fyj_provider;fyj_provider_code;", "whereSql":"fyj_base_supplier.fyj_auditing in ('1','3')", "whereValue":"", "whereType":"", "isSame":"0", "isShowData":"1", "isMoreSelect":"0","isReadonly":"1","queryField":"","likeType":"all","fieldName":"fyj_base_product.fyj_provider"};
							JxSelect.createSelectWin(selcfg, this, 'node_fyj_base_product_form');
						}},
					{xtype:'hidden', fieldLabel:'委外质检方案id', name:'fyj_base_product__fyj_entrust_case_id', anchor:'100%'},
					{xtype:'numberfield', fieldLabel:'库存可用量', name:'v_order_total_use_store__fyj_out_use_num', readOnly:true, anchor:'100%', maxLength:22},
					{xtype:'hidden', fieldLabel:'编辑人id', name:'fyj_base_product__fyj_edit_userid', defaultval:'fun_getUserId()', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'默认仓库id', name:'fyj_base_product__fyj_house_id', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'启用状态', name:'fyj_base_product__fyj_enable_state', defaultval:'1', anchor:'100%'}
				]
			},{
				border:false,
				columnWidth:0.2475,
				layout:'form',
				items:[
					{xtype:'textfield', fieldLabel:'货品编码', name:'fyj_base_product__fyj_product_code', anchor:'100%', maxLength:100},
					{xtype:'trigger', fieldLabel:'类别名称', name:'fyj_base_product__fyj_type_name',
						anchor:'100%', triggerClass:'x-form-search-trigger',
						maxLength:50, allowBlank:false, labelStyle:'color:#0077FF;', labelSeparator:'*', editable:false,
						onTriggerClick: function() {
							var selcfg = {"pageType":"combogrid", "nodeId":"fyj_product_type", "layoutPage":"/public/layout/layout_tree.js", "sourceField":"fyj_product_type.fyj_type_id;fyj_type_code;fyj_type_name;", "targetField":"fyj_base_product.fyj_type_id;fyj_type_code;fyj_type_name;", "whereSql":"", "whereValue":"", "whereType":"", "isSame":"0", "isShowData":"1", "isMoreSelect":"0","isReadonly":"1","queryField":"","likeType":"all","fieldName":"fyj_base_product.fyj_type_name"};
							JxSelect.createSelectWin(selcfg, this, 'node_fyj_base_product_form');
						}},
					{xtype:'textfield', fieldLabel:'规格', name:'fyj_base_product__fyj_product_type', anchor:'100%', maxLength:100},
					{xtype:'combo', fieldLabel:'主单位', name:'fyj_base_product__fyj_unit',
						anchor:'100%', triggerClass:'x-form-search-trigger',
						maxLength:50, allowBlank:false, labelStyle:'color:#0077FF;', labelSeparator:'*', editable:true,
						listeners:{afterrender: function(combo) {
							JxSelect.initCombo('fyj_base_product', combo, 'node_fyj_base_product_form');
						}}},
					{xtype:'combo', fieldLabel:'销售单位', name:'fyj_base_product__fyj_sales_unit',
						anchor:'100%', readOnly:true, triggerClass:'x-form-search-trigger',
						maxLength:50, editable:true,
						listeners:{afterrender: function(combo) {
							JxSelect.initCombo('fyj_base_product', combo, 'node_fyj_base_product_form');
						}}},
					{xtype:'numberfield', fieldLabel:'入库单价', name:'fyj_base_product__fyj_pur_price', anchor:'100%', maxLength:22},
					{xtype:'trigger', fieldLabel:'默认仓库', name:'fyj_base_product__fyj_house',
						anchor:'100%', triggerClass:'x-form-search-trigger',
						maxLength:50, editable:false,
						onTriggerClick: function() {
							var selcfg = {"pageType":"combogrid", "nodeId":"fyj_base_house", "layoutPage":"/public/layout/layout_tree.js", "sourceField":"fyj_base_house.fyj_house_id;fyj_house_name;fyj_house_code;", "targetField":"fyj_base_product.fyj_house_id;fyj_house;fyj_house_code;", "whereSql":"fyj_base_house.fyj_house_type in ('0')", "whereValue":"", "whereType":"", "isSame":"0", "isShowData":"1", "isMoreSelect":"0","isReadonly":"1","queryField":"","likeType":"all","fieldName":"fyj_base_product.fyj_house"};
							JxSelect.createSelectWin(selcfg, this, 'node_fyj_base_product_form');
						}},
					{xtype:'hidden', fieldLabel:'默认供应商编码', name:'fyj_base_product__fyj_provider_code', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'主键', name:'fyj_base_product__fyj_product_id', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'类别ID', name:'fyj_base_product__fyj_type_id', anchor:'100%'}
				]
			},{
				border:false,
				columnWidth:0.2475,
				layout:'form',
				items:[
					{xtype:'datefield', fieldLabel:'编辑日期', name:'fyj_base_product__fyj_edit_date', defaultval:'fun_getToday()', format:'Y-m-d', anchor:'100%', readOnly:true},
					{xtype:'textfield', fieldLabel:'编辑人', name:'fyj_base_product__fyj_edit_user', defaultval:'fun_getUserName()', readOnly:true, anchor:'100%', maxLength:70},
					{xtype:'textfield', fieldLabel:'编辑部门', name:'fyj_base_product__fyj_edit_dept', defaultval:'fun_getDeptName()', readOnly:true, anchor:'100%', maxLength:50},
					{xtype:'combo', fieldLabel:'多单位', name:'fyj_base_product__fyj_is_multiunit', defaultval:'0',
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
					{xtype:'combo', fieldLabel:'库存单位', name:'fyj_base_product__fyj_store_unit',
						anchor:'100%', readOnly:true, triggerClass:'x-form-search-trigger',
						maxLength:50, editable:true,
						listeners:{afterrender: function(combo) {
							JxSelect.initCombo('fyj_base_product', combo, 'node_fyj_base_product_form');
						}}},
					{xtype:'numberfield', fieldLabel:'出库单价', name:'fyj_base_product__fyj_out_price', anchor:'100%', maxLength:22},
					{xtype:'datefield', fieldLabel:'修改日期', name:'fyj_base_product__fyj_modify_date', format:'Y-m-d', anchor:'100%', readOnly:true},
					{xtype:'textfield', fieldLabel:'修改人', name:'fyj_base_product__fyj_modify_user', readOnly:true, anchor:'100%', maxLength:70},
					{xtype:'hidden', fieldLabel:'默认仓库编码', name:'fyj_base_product__fyj_house_code', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'序列号方案id', name:'fyj_base_product__fyj_coderule_id', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'默认供应商id', name:'fyj_base_product__fyj_provider_id', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'类别编号', name:'fyj_base_product__fyj_type_code', anchor:'100%'}
				]
			},{
				border:false,
				columnWidth:0.2475,
				layout:'form',
				items:[
					{xtype:'imagefield', fieldLabel:'货品图片', name:'fyj_base_product__fyj_product_img', anchor:'100%', height:210, maxLength:50},
					{xtype:'hidden', fieldLabel:'方案编码', name:'fyj_base_product__fyj_rule_code', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'编辑部门id', name:'fyj_base_product__fyj_edit_deptid', defaultval:'fun_getDeptId()', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'最近进价', name:'fyj_base_product__fyj_last_price', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'采购质检方案id', name:'fyj_base_product__fyj_pur_case_id', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'生产质检方案id', name:'fyj_base_product__fyj_work_case_id', anchor:'100%'}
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
					{xtype:'textarea', fieldLabel:'备注', name:'fyj_base_product__fyj_memo', anchor:'100%', height:60, maxLength:200}
				]
			}
			]
		}]
		},{
			anchor:'100%',
			border:false,
			layout:'column',
			baseCls:'xf-panel',
			iconCls:'x-tool-toggle', 
			title:'其他信息',
			collapsible:false,
			collapsed:false,
			autoHeight:true,
			items:[{
				border:false,
				columnWidth:0.2475,
				layout:'form',
				items:[
					{xtype:'combo', fieldLabel:'批号管理', name:'fyj_base_product__fyj_use_batch', defaultval:'0',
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
					{xtype:'numberfield', fieldLabel:'库存上限', name:'fyj_base_product__fyj_upper_limit', anchor:'100%', maxLength:22}
				]
			},{
				border:false,
				columnWidth:0.2475,
				layout:'form',
				items:[
					{xtype:'combo', fieldLabel:'保质期提醒', name:'fyj_base_product__fyj_use_shelf', defaultval:'0',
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
					{xtype:'numberfield', fieldLabel:'库存下限', name:'fyj_base_product__fyj_lower_limit', anchor:'100%', maxLength:22}
				]
			},{
				border:false,
				columnWidth:0.2475,
				layout:'form',
				items:[
					{xtype:'numberfield', decimalPrecision:0, fieldLabel:'保质期', name:'fyj_base_product__fyj_shelf_life', readOnly:true, anchor:'100%', maxLength:22},
					{xtype:'combo', fieldLabel:'序列号管理', name:'fyj_base_product__fyj_use_sn', defaultval:'0',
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
						value: Datayesno[0][0]}
				]
			},{
				border:false,
				columnWidth:0.2475,
				layout:'form',
				items:[
					{xtype:'combo', fieldLabel:'保质期单位', name:'fyj_base_product__fyj_shelf_unit',
						anchor:'100%', readOnly:true, editable:false,
						store: new Ext.data.SimpleStore({
							fields:['value','text'],
							data: Datashelf_unit
						}),
						emptyText: jx.star.select,
						mode: 'local',
						triggerAction: 'all',
						valueField: 'value',
						displayField: 'text',
						value: Datashelf_unit[0][0]},
					{xtype:'trigger', fieldLabel:'序列号方案', name:'fyj_base_product__fyj_coderule',
						anchor:'100%', readOnly:true, triggerClass:'x-form-search-trigger',
						maxLength:50, editable:true,
						onTriggerClick: function() {
							var selcfg = {"pageType":"combogrid", "nodeId":"fyj_code_rule", "layoutPage":"", "sourceField":"code_rule.fyj_rule_code;code_rule.fyj_rule_name;code_rule.rule_id;", "targetField":"fyj_base_product.fyj_rule_code;fyj_base_product.fyj_coderule;fyj_base_product.fyj_coderule_id;", "whereSql":"code_rule.fyj_auditing in ('1','3')", "whereValue":"", "whereType":"", "isSame":"0", "isShowData":"1", "isMoreSelect":"0","isReadonly":"1","queryField":"","likeType":"all","fieldName":"fyj_base_product.fyj_coderule"};
							JxSelect.createSelectWin(selcfg, this, 'node_fyj_base_product_form');
						}}
				]
			}
			]
		},{
			baseCls:'xf-panel',
			iconCls:'x-tool-toggle', 
			title:'存货信息',
			collapsible:false,
			collapsed:false,
			items:[{
			anchor:'100%',
			border:false,
			layout:'column',
			autoHeight:true,
			items:[{
				border:false,
				columnWidth:0.2475,
				layout:'form',
				items:[
					{xtype:'hidden', fieldLabel:'自制', name:'fyj_base_product__fyj_is_work', defaultval:'1', anchor:'100%'}
				]
			},{
				border:false,
				columnWidth:0.2475,
				layout:'form',
				items:[
					{xtype:'hidden', fieldLabel:'是否生产入库检验', name:'fyj_base_product__fyj_work_check', defaultval:'0', anchor:'100%'}
				]
			},{
				border:false,
				columnWidth:0.2475,
				layout:'form',
				items:[
					{xtype:'hidden', fieldLabel:'生产质检方案', name:'fyj_base_product__fyj_work_case_name', anchor:'100%'}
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
				columnWidth:0.2475,
				layout:'form',
				items:[
					{xtype:'hidden', fieldLabel:'委外', name:'fyj_base_product__fyj_is_entrust', anchor:'100%'}
				]
			},{
				border:false,
				columnWidth:0.2475,
				layout:'form',
				items:[
					{xtype:'hidden', fieldLabel:'是否委外入库检验', name:'fyj_base_product__fyj_entrust_check', defaultval:'0', anchor:'100%'}
				]
			},{
				border:false,
				columnWidth:0.2475,
				layout:'form',
				items:[
					{xtype:'hidden', fieldLabel:'委外质检方案', name:'fyj_base_product__fyj_entrust_case_name', anchor:'100%'}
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
				columnWidth:0.2475,
				layout:'form',
				items:[
					{xtype:'hidden', fieldLabel:'外购', name:'fyj_base_product__fyj_is_pur', defaultval:'1', anchor:'100%'}
				]
			},{
				border:false,
				columnWidth:0.2475,
				layout:'form',
				items:[
					{xtype:'hidden', fieldLabel:'是否采购入库检验', name:'fyj_base_product__fyj_pur_check', defaultval:'0', anchor:'100%'}
				]
			},{
				border:false,
				columnWidth:0.2475,
				layout:'form',
				items:[
					{xtype:'hidden', fieldLabel:'采购质检方案', name:'fyj_base_product__fyj_pur_case_name', anchor:'100%'}
				]
			}
			]
		}]
		},{
			anchor:'100%',
			border:false,
			layout:'column',
			baseCls:'xf-panel',
			iconCls:'x-tool-toggle', 
			title:'预留信息',
			collapsible:true,
			collapsed:true,
			autoHeight:true,
			items:[{
				border:false,
				columnWidth:0.2475,
				layout:'form',
				items:[
					{xtype:'textfield', fieldLabel:'预留字段1', name:'fyj_base_product__fyj_reserved_field_text1', anchor:'100%', maxLength:50},
					{xtype:'textfield', fieldLabel:'预留字段5', name:'fyj_base_product__fyj_reserved_field_text5', anchor:'100%', maxLength:50},
					{xtype:'numberfield', fieldLabel:'预留字段9', name:'fyj_base_product__fyj_reserved_field_num4', anchor:'100%', maxLength:22}
				]
			},{
				border:false,
				columnWidth:0.2475,
				layout:'form',
				items:[
					{xtype:'textfield', fieldLabel:'预留字段2', name:'fyj_base_product__fyj_reserved_field_text2', anchor:'100%', maxLength:50},
					{xtype:'numberfield', fieldLabel:'预留字段6', name:'fyj_base_product__fyj_reserved_field_num1', anchor:'100%', maxLength:22},
					{xtype:'numberfield', fieldLabel:'预留字段10', name:'fyj_base_product__fyj_reserved_field_num5', anchor:'100%', maxLength:22}
				]
			},{
				border:false,
				columnWidth:0.2475,
				layout:'form',
				items:[
					{xtype:'textfield', fieldLabel:'预留字段3', name:'fyj_base_product__fyj_reserved_field_text3', anchor:'100%', maxLength:50},
					{xtype:'numberfield', fieldLabel:'预留字段7', name:'fyj_base_product__fyj_reserved_field_num2', anchor:'100%', maxLength:22}
				]
			},{
				border:false,
				columnWidth:0.2475,
				layout:'form',
				items:[
					{xtype:'textfield', fieldLabel:'预留字段4', name:'fyj_base_product__fyj_reserved_field_text4', anchor:'100%', maxLength:50},
					{xtype:'numberfield', fieldLabel:'预留字段8', name:'fyj_base_product__fyj_reserved_field_num3', anchor:'100%', maxLength:22}
				]
			}
			]
		}]
	}];
	
	config.param = {
		items: items,
		funid: 'fyj_base_product'
	};

	config.param.formWidth = '100%';
	JxFormSub.formAddSub(config);

	config.initpage = function (formNode) {

    var myForm = formNode.page.getForm();
    var event = formNode.event;

    var is_multiunit = myForm.findField('fyj_base_product__fyj_is_multiunit'); //多单位控件
    var use_sn = myForm.findField('fyj_base_product__fyj_use_sn'); //序列号管理控件
    var use_shelf = myForm.findField('fyj_base_product__fyj_use_shelf'); //保质期提醒控件
    var fyj_unit = myForm.findField('fyj_base_product__fyj_unit'); //主单位控件
    var fyj_use_batch = myForm.findField('fyj_base_product__fyj_use_batch'); //批号管理控件
    var fyj_auditing = myForm.findField('fyj_base_product__fyj_auditing'); //状态控件

    var becreate = function () {
        var is_multiunit_value = myForm.findField('fyj_base_product__fyj_is_multiunit').getValue(); //多单位值
        var fyj_pur_unit = myForm.findField('fyj_base_product__fyj_pur_unit'); //采购单位控件
        var fyj_sales_unit = myForm.findField('fyj_base_product__fyj_sales_unit'); //销售单位控件
        var fyj_store_unit = myForm.findField('fyj_base_product__fyj_store_unit'); //库存单位控件
        var use_sn_value = myForm.findField('fyj_base_product__fyj_use_sn').getValue(); //序列号管理值
        var fyj_coderule = myForm.findField('fyj_base_product__fyj_coderule'); //序列号方案控件
        var fyj_use_shelf = myForm.findField('fyj_base_product__fyj_use_shelf'); //保质期提醒控件
        var use_shelf_value = myForm.findField('fyj_base_product__fyj_use_shelf').getValue(); //保质期提醒值
        var fyj_shelf_life = myForm.findField('fyj_base_product__fyj_shelf_life'); //保质期控件
        var fyj_shelf_unit = myForm.findField('fyj_base_product__fyj_shelf_unit'); //保质期单位控件
        var fyj_auditing_value = myForm.findField('fyj_base_product__fyj_auditing').getValue(); //状态控件值

        var fyj_use_batch_value = myForm.findField('fyj_base_product__fyj_use_batch').getValue(); //批号管理控件
        if (fyj_auditing_value == '0') {
            if (is_multiunit_value == '1') {
                fyj_pur_unit.setReadOnly(false);
                fyj_sales_unit.setReadOnly(false);
                fyj_store_unit.setReadOnly(false);
            }
            if (use_sn_value == '1') {
                fyj_coderule.setReadOnly(false);
            }
            if (fyj_use_batch_value == '1') {
                fyj_use_shelf.setDisabled(false);
            }
            if (use_shelf_value == '1') {
                fyj_shelf_life.setReadOnly(false);
                fyj_shelf_unit.setReadOnly(false);
            }

        }
    }

    event.on('aftercreate', function (formNode) {
        becreate();
        var myform = event.form;
        var self = this;
        //refreshForm()是定义在Formevent.js中的一个自定义通用方法，通过事件aftersave驱动对该方法的调用，完成表单刷新
        self.refreshForm();
        var grid = myform.myGrid;
        grid.getStore().reload();
        var subps = formNode.page.subgrids;
        if (subps == null || subps.length == 0)
            return true;
        for (var i = 0; i < subps.length; i++) {
            var subgrid = subps[i].getComponent(0);
            subgrid.getStore().reload();
        }
    });

    event.on('aftersave', function (formNode) {
        var myform = event.form;
        var self = this;
        //refreshForm()是定义在Formevent.js中的一个自定义通用方法，通过事件aftersave驱动对该方法的调用，完成表单刷新
        self.refreshForm();
        var grid = myform.myGrid;
        grid.getStore().reload();
        var subps = formNode.page.subgrids;
        if (subps == null || subps.length == 0)
            return true;
        for (var i = 0; i < subps.length; i++) {
            var subgrid = subps[i].getComponent(0);
            subgrid.getStore().reload();
        }
    });

    event.on('beforecreate', function (event) {
        becreate();
        var form = formNode.page.getForm();
        var tree = JxUtil.getLayoutTree(formNode.page);
        var selnode = tree.selModel.selNode;
        if (selnode) {
            var attr = selnode.attributes;
            var type_id = attr.id;
            var type_name = attr.text;
            var type_code = attr.fyj_type_code;
            form.findField('fyj_base_product__fyj_type_id').setValue(type_id);
            form.findField('fyj_base_product__fyj_type_code').setValue(type_code);
            form.findField('fyj_base_product__fyj_type_name').setValue(type_name);
        }
    });

    event.on('afteraudit', function (formNode) {
        becreate();
    });

    fyj_unit.on('change', function (field) {
        var myForm = formNode.page.getForm();
        var fyj_is_multiunit_value = myForm.findField('fyj_base_product__fyj_is_multiunit').getValue();
        var fyj_unit_value = myForm.findField('fyj_base_product__fyj_unit').getValue(); //主单位值
        var fyj_pur_unit = myForm.findField('fyj_base_product__fyj_pur_unit').getValue();
        var fyj_sales_unit = myForm.findField('fyj_base_product__fyj_sales_unit').getValue();
        var fyj_store_unit = myForm.findField('fyj_base_product__fyj_store_unit').getValue();
        if (fyj_pur_unit != null && fyj_pur_unit.length > 0) {
            if (fyj_is_multiunit_value != '1') {
                myForm.findField('fyj_base_product__fyj_pur_unit').setValue(fyj_unit_value);
            }
        } else {
            myForm.findField('fyj_base_product__fyj_pur_unit').setValue(fyj_unit_value);
        }
        if (fyj_sales_unit != null && fyj_sales_unit.length > 0) {
            if (fyj_is_multiunit_value != '1') {
                myForm.findField('fyj_base_product__fyj_sales_unit').setValue(fyj_unit_value);
            }
        } else {
            myForm.findField('fyj_base_product__fyj_sales_unit').setValue(fyj_unit_value);
        }
        if (fyj_store_unit != null && fyj_store_unit.length > 0) {
            if (fyj_is_multiunit_value != '1') {
                myForm.findField('fyj_base_product__fyj_store_unit').setValue(fyj_unit_value);
            }
        } else {
            myForm.findField('fyj_base_product__fyj_store_unit').setValue(fyj_unit_value);
        }
    });
    is_multiunit.on('change', function (field) {
        var myForm = formNode.page.getForm();
        var is_multiunit_value = myForm.findField('fyj_base_product__fyj_is_multiunit').getValue(); //多单位值
        var fyj_pur_unit = myForm.findField('fyj_base_product__fyj_pur_unit'); //采购单位控件
        var fyj_sales_unit = myForm.findField('fyj_base_product__fyj_sales_unit'); //销售单位控件
        var fyj_store_unit = myForm.findField('fyj_base_product__fyj_store_unit'); //库存单位控件
        var fyj_unit_value = myForm.findField('fyj_base_product__fyj_unit').getValue();
        if (is_multiunit_value == '0') {
            fyj_pur_unit.setReadOnly(true);
            fyj_sales_unit.setReadOnly(true);
            //fyj_store_unit.setReadOnly(true);
            myForm.findField('fyj_base_product__fyj_sales_unit').setValue(fyj_unit_value);
            myForm.findField('fyj_base_product__fyj_store_unit').setValue(fyj_unit_value);
            myForm.findField('fyj_base_product__fyj_pur_unit').setValue(fyj_unit_value);
        } else {
            fyj_pur_unit.setReadOnly(false);
            fyj_sales_unit.setReadOnly(false);
            //fyj_store_unit.setReadOnly(false);
            myForm.findField('fyj_base_product__fyj_sales_unit').setValue(fyj_unit_value);
            myForm.findField('fyj_base_product__fyj_store_unit').setValue(fyj_unit_value);
            myForm.findField('fyj_base_product__fyj_pur_unit').setValue(fyj_unit_value);
        }
    });

    use_sn.on('change', function (field) {
        var myForm = formNode.page.getForm();
        var use_sn_value = myForm.findField('fyj_base_product__fyj_use_sn').getValue(); //序列号管理值
        var fyj_coderule = myForm.findField('fyj_base_product__fyj_coderule'); //序列号方案控件
        if (use_sn_value == '0') {
            fyj_coderule.setReadOnly(true);
            myForm.findField('fyj_base_product__fyj_coderule').setValue('');
            myForm.findField('fyj_base_product__fyj_rule_code').setValue('');
            myForm.findField('fyj_base_product__fyj_coderule_id').setValue('');
        } else {
            fyj_coderule.setReadOnly(false);
        }
    });

    fyj_use_batch.on('change', function (field) {
        var myForm = formNode.page.getForm();
        var fyj_use_batch_value = myForm.findField('fyj_base_product__fyj_use_batch').getValue(); //批号管理值
        var fyj_shelf_life = myForm.findField('fyj_base_product__fyj_shelf_life'); //保质期控件
        var fyj_shelf_unit = myForm.findField('fyj_base_product__fyj_shelf_unit'); //保质期单位控件
        var fyj_use_shelf = myForm.findField('fyj_base_product__fyj_use_shelf'); //保质期提醒控件
        if (fyj_use_batch_value == '0') {
            myForm.findField('fyj_base_product__fyj_use_shelf').osetValue('0');
            myForm.findField('fyj_base_product__fyj_shelf_life').osetValue('');
            myForm.findField('fyj_base_product__fyj_shelf_unit').osetValue('');
            fyj_shelf_life.setReadOnly(true);
            fyj_shelf_unit.setReadOnly(true);
            fyj_use_shelf.setDisabled(true);
        } else {
            fyj_use_shelf.setDisabled(false);
        }
    });

    use_shelf.on('change', function (field) {
        var myForm = formNode.page.getForm();
        var use_shelf_value = myForm.findField('fyj_base_product__fyj_use_shelf').getValue(); //保质期提醒值
        var fyj_shelf_life = myForm.findField('fyj_base_product__fyj_shelf_life'); //保质期控件
        var fyj_shelf_unit = myForm.findField('fyj_base_product__fyj_shelf_unit'); //保质期单位控件
        if (use_shelf_value == '0') {
            fyj_shelf_life.setReadOnly(true);
            fyj_shelf_unit.setReadOnly(true);
            myForm.findField('fyj_base_product__fyj_shelf_life').setValue('');
            myForm.findField('fyj_base_product__fyj_shelf_unit').setValue('');
        } else {
            fyj_shelf_life.setReadOnly(false);
            fyj_shelf_unit.setReadOnly(false);
        }
    });
};

config.eventcfg = {
    initOther: function () {
        //获取当前表单
        var myForm = this.form;
        var is_multiunit_value = myForm.findField('fyj_base_product__fyj_is_multiunit').getValue(); //多单位值
        var fyj_pur_unit = myForm.findField('fyj_base_product__fyj_pur_unit'); //采购单位控件
        var fyj_sales_unit = myForm.findField('fyj_base_product__fyj_sales_unit'); //销售单位控件
        var fyj_store_unit = myForm.findField('fyj_base_product__fyj_store_unit'); //库存单位控件
        var use_sn_value = myForm.findField('fyj_base_product__fyj_use_sn').getValue(); //序列号管理值
        var fyj_coderule = myForm.findField('fyj_base_product__fyj_coderule'); //序列号方案控件
        var fyj_use_shelf = myForm.findField('fyj_base_product__fyj_use_shelf'); //保质期提醒控件
        var use_shelf_value = myForm.findField('fyj_base_product__fyj_use_shelf').getValue(); //保质期提醒值
        var fyj_shelf_life = myForm.findField('fyj_base_product__fyj_shelf_life'); //保质期控件
        var fyj_shelf_unit = myForm.findField('fyj_base_product__fyj_shelf_unit'); //保质期单位控件
        var fyj_auditing_value = myForm.findField('fyj_base_product__fyj_auditing').getValue(); //状态控件值
        var fyj_use_batch_value = myForm.findField('fyj_base_product__fyj_use_batch').getValue(); //批号管理控件
        fyj_pur_unit.setReadOnly(true);
        fyj_sales_unit.setReadOnly(true);
        fyj_store_unit.setReadOnly(true);
        fyj_coderule.setReadOnly(true);
        fyj_use_shelf.setDisabled(true);
        fyj_shelf_life.setReadOnly(true);
        fyj_shelf_unit.setReadOnly(true);
        if (fyj_auditing_value == '0') {
            if (is_multiunit_value == '1') {
                fyj_pur_unit.setReadOnly(false);
                fyj_sales_unit.setReadOnly(false);
            }
            if (use_sn_value == '1') {
                fyj_coderule.setReadOnly(false);
            }
            if (fyj_use_batch_value == '1') {
                fyj_use_shelf.setDisabled(false);
            }
            if (use_shelf_value == '1') {
                fyj_shelf_life.setReadOnly(false);
                fyj_shelf_unit.setReadOnly(false);
            }

        }
    },
    revokeOrder: function (data) {
        var self = this;
        var form = this.form;
        var keyid = form.get('fyj_base_product__fyj_product_id');
        var record = form.myRecord;
        var auditing = form.get('fyj_base_product__fyj_auditing');
        if (auditing != '3') {
            JxHint.alert(jx.project.notcheck); //该单据未审核，不能执行
            return;
        }
        var hdcall = function () {
            var endcall = function (data) {
                record.set("fyj_base_product__fyj_auditing", "0");
                record.commit();
                self.form.loadRecord(record);
                self.initForm();
            };
            //发送请求
            var params = 'funid=fyj_base_product&eventcode=revokeOrder&keyid=' + keyid;
            Request.postRequest(params, endcall);
        }
        Ext.Msg.confirm(jx.base.hint, jx.project.checktip, function (btn) { //确定撤回当前记录吗
            if (btn == 'yes')
                hdcall();
        });
    },
    disable_product: function (data) {
        var self = this;
        var form = this.form;
        var keyid = form.get('fyj_base_product__fyj_product_id');
        var record = form.myRecord;
        var params = 'funid=fyj_base_product&eventcode=disable_product&fyj_enable_state=2&keyid=' + keyid;
        var hdcall = function () {
            record.set("fyj_base_product__fyj_enable_state", "2");
            record.commit();
            self.form.loadRecord(record);
            self.initForm();
        }
        Request.postRequest(params, hdcall);
    },
    enable_product: function (data) {
        var self = this;
        var form = this.form;
        var keyid = form.get('fyj_base_product__fyj_product_id');
        var record = form.myRecord;
        var params = 'funid=fyj_base_product&eventcode=disable_product&fyj_enable_state=1&keyid=' + keyid;
        var hdcall = function () {
            record.set("fyj_base_product__fyj_enable_state", "1");
            record.commit();
            self.form.loadRecord(record);
            self.initForm();
        }
        Request.postRequest(params, hdcall);
    },
    del2: function () {
        var self = this;
        var keyid = self.getPkField().getValue();
        if (keyid == null || keyid.length == 0) {
            JxHint.alert(jx.event.nokey); //当前记录没有主键值，不能操作！
            return;
        }

        if (this.checkAudit(self.audit1, 'del'))
            return;
        if (this.fireEvent('beforedelete', this) == false)
            return;

        //删除提交
        var hdcall = function () {
            //设置请求的参数
            var params = 'funid=' + self.define.nodeid + '&keyid=' + keyid;
            params += '&pagetype=form&eventcode=delete2';

            //删除后要处理的内容
            var endcall = function (data) {
                //清除脏标记，设置最新的原始值
                JxUtil.clearDirty(self.form);
                //删除表格中的数据
                var record = self.form.myRecord;
                if (record != null) {
                    var store = self.form.myStore;
                    if (store != null)
                        store.remove(record);
                }
                //删除记录后新增一条记录
                self.create();

                self.fireEvent('afterdelete', self, data);
            };

            //发送请求
            Request.postRequest(params, endcall);
        };
        //'确定删除当前记录吗？'
        Ext.Msg.confirm(jx.base.hint, jx.project.tip153, function (btn) {
            if (btn == "yes")
                hdcall();
        });
    }

}
	
	return new Jxstar.FormNode(config);
}