config.eventcfg = {
    work_pick_apply: function(){
        var det_ids = '';
        var records = this.grid.getSelectionModel().getSelections();
        if (records == null || records.length == 0){
			JxHint.alert(jx.project.tip144);
			return;
		}
        for (var i = 0; i < records.length; i++) {
            var det_id = records[i].get('fyj_work_order_pick__fyj_det_id');
			det_ids += '&keyid=' + det_id
        }
        var pform = JxUtil.getParentForm(this.grid);
        var fyj_work_id = pform.get('fyj_work_order__fyj_work_id');
        var params = 'funid=fyj_work_order_pick' + det_ids + '&fyj_work_id=' + fyj_work_id;
        params += '&pagetype=grid&eventcode=work_pick_apply';
        var endcall = function(data) {
            var where_sql = data.where_sql;
            if (where_sql && where_sql != '') {
                var nodeId = 'fyj_work_pick_apply';
                var pageParam = {
                    //pageType: 'form',
                    whereSql: where_sql,
                    whereValue: '',
                    whereType: ''
                    // showType: 'grid'
                };
                Jxstar.createNode(nodeId, pageParam);
            }
			//重新加载数据
			this.grid.getStore().reload();
		};
        //发送请求
		Request.postRequest(params, endcall);
    },
    work_replenish: function(){
        var det_ids = '';
        var records = this.grid.getSelectionModel().getSelections();
        if (records == null || records.length == 0){
			JxHint.alert(jx.project.tip144);
			return;
		}
        for (var i = 0; i < records.length; i++) {
            var det_id = records[i].get('fyj_work_order_pick__fyj_det_id');
			det_ids += '&keyid=' + det_id
        }
        var pform = JxUtil.getParentForm(this.grid);
        var fyj_work_id = pform.get('fyj_work_order__fyj_work_id');
        var params = 'funid=fyj_work_order_pick' + det_ids + '&fyj_work_id=' + fyj_work_id;
        params += '&pagetype=grid&eventcode=work_replenish';
        var endcall = function(data) {
            var where_sql = data.where_sql;
            if (where_sql && where_sql != '') {
                var nodeId = 'fyj_work_replenish';
                var pageParam = {
                    //pageType: 'form',
                    whereSql: where_sql,
                    whereValue: '',
                    whereType: ''
                    // showType: 'grid'
                };
                Jxstar.createNode(nodeId, pageParam);
            }
			//重新加载数据
			this.grid.getStore().reload();
		};
        //发送请求
		Request.postRequest(params, endcall);
    },
    work_replenish_back: function(){
        var det_ids = '';
        var records = this.grid.getSelectionModel().getSelections();
        if (records == null || records.length == 0){
			JxHint.alert(jx.project.tip144);
			return;
		}
        for (var i = 0; i < records.length; i++) {
            var det_id = records[i].get('fyj_work_order_pick__fyj_det_id');
			det_ids += '&keyid=' + det_id;
            var fyj_more_num = records[i].get('fyj_work_order_pick__fyj_more_num');
            if (fyj_more_num <= 0){
                JxHint.alert(jx.project.tip147);
				return;
            }
        }
        var pform = JxUtil.getParentForm(this.grid);
        var fyj_work_id = pform.get('fyj_work_order__fyj_work_id');
        var params = 'funid=fyj_work_order_pick' + det_ids + '&fyj_work_id=' + fyj_work_id;
        params += '&pagetype=grid&eventcode=work_replenish_back';
        var endcall = function(data) {
            var where_sql = data.where_sql;
            if (where_sql && where_sql != '') {
                var nodeId = 'fyj_work_replenish_back';
                var pageParam = {
                    //pageType: 'form',
                    whereSql: where_sql,
                    whereValue: '',
                    whereType: ''
                    // showType: 'grid'
                };
                Jxstar.createNode(nodeId, pageParam);
            }
			//重新加载数据
			this.grid.getStore().reload();
		};
        //发送请求
		Request.postRequest(params, endcall);
    }
}
