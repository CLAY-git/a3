config.initpage = function (gridNode) {
    var grid = gridNode.page;
    var event = gridNode.event;
    event.on('afteraudit', function (ge) {
        var params = 'funid=sys_fun_base&moduleid=&pagetype=grid&eventcode=createNode&projectpath=' + Jxstar.session['project_path'];

        //生成文件后自动加载该文件
        var hdcall = function () {
            var params2 = 'funid=sys_fun_base&pagetype=grid&eventcode=createRule&projectpath=' + Jxstar.session['project_path'];
            //生成文件后自动加载该文件
            var hdcall2 = function () {
                Request.loadJS('/public/data/RuleData.js');
                Request.loadJS('/public/data/NodeDefine.js');
            };
            Request.postRequest(params2, hdcall2);
        };
        //发送请求
        Request.postRequest(params, hdcall);

    });
    grid.on('afteredit', function (e) {
        if (e.field == 'fyj_system_set__fyj_version_type') {
            var fyj_version_type = e.record.get('fyj_system_set__fyj_version_type');
            if (fyj_version_type == 'A1') {
                var fyj_use_location = '1';
                var fyj_use_batch = '0';
                var fyj_use_sn = '0';
                var fyj_use_multiunit = '0';
                var fyj_sales_show = '1';
                var fyj_pur_show = '1';
                var fyj_account_show = '1';
                var fyj_entrust_show = '1';
                var fyj_work_show = '1';
                var fyj_use_quality = '0';
                var fyj_use_multistore = '0';
                var fyj_use_pick = '0';
                var fyj_pick_fun = '';
            } else if (fyj_version_type == 'A2') {
                var fyj_use_location = '1';
                var fyj_use_batch = '1';
                var fyj_use_sn = '1';
                var fyj_use_multiunit = '0';
                var fyj_sales_show = '1';
                var fyj_pur_show = '1';
                var fyj_account_show = '1';
				var fyj_entrust_show = '1';
                var fyj_work_show = '1';
                var fyj_use_quality = '0';
                var fyj_use_multistore = '1';
                var fyj_use_pick = '0';
                var fyj_pick_fun = '';
            } else if (fyj_version_type == 'A3') {
                var fyj_use_location = '1';
                var fyj_use_batch = '1';
                var fyj_use_sn = '1';
                var fyj_use_multiunit = '1';
                var fyj_sales_show = '3';
                var fyj_pur_show = '3';
                var fyj_account_show = '2';
				var fyj_entrust_show = '1';
                var fyj_work_show = '1';
                var fyj_use_quality = '0';
                var fyj_use_multistore = '1';
                var fyj_use_pick = '1';
                var fyj_pick_fun = '';
            }else if (fyj_version_type == 'B1') {
                var fyj_use_location = '1';
                var fyj_use_batch = '1';
                var fyj_use_sn = '1';
                var fyj_use_multiunit = '1';
                var fyj_sales_show = '3';
                var fyj_pur_show = '3';
                var fyj_account_show = '2';
				var fyj_entrust_show = '1';
                var fyj_work_show = '2';
                var fyj_use_quality = '0';
                var fyj_use_multistore = '1';
                var fyj_use_pick = '1';
                var fyj_pick_fun = '';
            }else if (fyj_version_type == 'B2') {
                var fyj_use_location = '1';
                var fyj_use_batch = '1';
                var fyj_use_sn = '1';
                var fyj_use_multiunit = '1';
                var fyj_sales_show = '3';
                var fyj_pur_show = '3';
                var fyj_account_show = '2';
				var fyj_entrust_show = '3';
                var fyj_work_show = '3';
                var fyj_use_quality = '1';
                var fyj_use_multistore = '1';
                var fyj_use_pick = '1';
                var fyj_pick_fun = '';
            }
            e.record.set('fyj_system_set__fyj_use_location', fyj_use_location);
            e.record.set('fyj_system_set__fyj_use_batch', fyj_use_batch);
            e.record.set('fyj_system_set__fyj_use_sn', fyj_use_sn);
            e.record.set('fyj_system_set__fyj_use_multiunit', fyj_use_multiunit);
            e.record.set('fyj_system_set__fyj_sales_show', fyj_sales_show);
            e.record.set('fyj_system_set__fyj_pur_show', fyj_pur_show);
            e.record.set('fyj_system_set__fyj_account_show', fyj_account_show);
            e.record.set('fyj_system_set__fyj_use_multistore', fyj_use_multistore);
            e.record.set('fyj_system_set__fyj_use_pick', fyj_use_pick);
            e.record.set('fyj_system_set__fyj_pick_fun', fyj_pick_fun);
            e.record.set('fyj_system_set__fyj_entrust_show', fyj_entrust_show);
            e.record.set('fyj_system_set__fyj_work_show', fyj_work_show);
            e.record.set('fyj_system_set__fyj_use_quality', fyj_use_quality);
        }
    });
};
