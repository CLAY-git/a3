Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var cols = [
	{col:{header:'*子件货品编码', width:172, sortable:true, editable:true, hcss:'color:#0077FF;',
		editor:new Ext.form.ComboBox({
			maxLength:100, name:'fyj_product_bom_det__fyj_product_code', 
			editable:true, hcss:'color:#0077FF;', allowBlank:false,
			triggerClass:'x-form-search-trigger', 
			listeners:{afterrender: function(combo) {
				JxSelect.initCombo('fyj_product_bom_det', combo, 'node_fyj_product_bom_det_editgrid');
			}}
		})}, field:{name:'fyj_product_bom_det__fyj_product_code',type:'string'}},
	{col:{header:'子件货品名称', width:169, sortable:true}, field:{name:'fyj_product_bom_det__fyj_product_name',type:'string'}},
	{col:{header:'型号', width:145, sortable:true}, field:{name:'fyj_product_bom_det__fyj_product_size',type:'string'}},
	{col:{header:'规格', width:150, sortable:true}, field:{name:'fyj_product_bom_det__fyj_product_type',type:'string'}},
	{col:{header:'单位', width:42, sortable:true}, field:{name:'fyj_product_bom_det__fyj_unit',type:'string'}},
	{col:{header:'类别名称', width:100, sortable:true, hidden:true}, field:{name:'fyj_product_bom_det__fyj_type_name',type:'string'}},
	{col:{header:'类别编号', width:100, sortable:true, hidden:true}, field:{name:'fyj_product_bom_det__fyj_type_code',type:'string'}},
	{col:{header:'*需求数量', width:143, sortable:true, defaultval:'1', align:'right',
		editable:true, hcss:'color:#0077FF;',
		editor:new Ext.form.NumberField({
			maxLength:22, allowBlank:false
		}),renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_product_bom_det__fyj_need_num',type:'float'}},
	{col:{header:'损耗率%', width:100, sortable:true, defaultval:'0', align:'right',
		editable:true, hcss:'color:#2E6DA4;',
		editor:new Ext.form.NumberField({
			maxLength:22
		}),renderer:JxUtil.formatNumber(2)}, field:{name:'fyj_product_bom_det__fyj_less_rate',type:'float'}},
	{col:{header:'子件bom编码', width:222, sortable:true, editable:true, hcss:'color:#2E6DA4;',
		editor:new Ext.form.TriggerField({
			maxLength:50,
			editable:false,
			triggerClass:'x-form-search-trigger', 
			onTriggerClick: function() {
				var selcfg = {"pageType":"combogrid", "nodeId":"fyj_product_bom", "layoutPage":"", "sourceField":"fyj_product_bom.fyj_bom_code;fyj_bom_id", "targetField":"fyj_product_bom_det.fyj_bom_code_c;fyj_bom_id_c", "whereSql":"fyj_product_bom.fyj_product_id = ? and fyj_product_bom.is_invalid = '0'", "whereValue":"[fyj_product_bom_det__fyj_product_id]", "whereType":"string", "isSame":"0", "isShowData":"1", "isMoreSelect":"0","isReadonly":"1","queryField":"","likeType":"all","fieldName":"fyj_product_bom_det.fyj_bom_code_c"};
				JxSelect.createSelectWin(selcfg, this, 'node_fyj_product_bom_det_editgrid');
			}
		})}, field:{name:'fyj_product_bom_det__fyj_bom_code_c',type:'string'}},
	{col:{header:'库存可用量', width:80, sortable:true, align:'right',renderer:JxUtil.formatNumber(2)}, field:{name:'v_order_total_use_store__fyj_out_use_num',type:'float'}},
	{col:{header:'备注', width:200, sortable:true, editable:true, hcss:'color:#2E6DA4;',
		editor:new Ext.form.TextField({
			maxLength:200
		})}, field:{name:'fyj_product_bom_det__fyj_memo',type:'string'}},
	{col:{header:'子件bomid', width:100, sortable:true, hidden:true}, field:{name:'fyj_product_bom_det__fyj_bom_id_c',type:'string'}},
	{col:{header:'子件货品id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_bom_det__fyj_product_id',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_bom_det__fyj_det_id',type:'string'}},
	{col:{header:'BOMid', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_bom_det__fyj_bom_id',type:'string'}},
	{col:{header:'类别ID', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_bom_det__fyj_type_id',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '1',
		isshow: '1',
		funid: 'fyj_product_bom_det'
	};
	
	
	config.eventcfg = {
    dataImportParam: function(srcNodeId) {
        var pform = JxUtil.getParentForm(this.grid);
        var fyj_product_id = pform.get('fyj_product_bom__fyj_product_id');
        options= {
            whereSql: 'fyj_base_product_cfg.fyj_product_id <> ?',
            whereValue: fyj_product_id,
            whereType: 'string',
        };
        return options;
    }
}﻿
		
	return new Jxstar.GridNode(config);
}